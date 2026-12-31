/*
  SPDX-FileCopyrightText: 2019-2026 Sett Sarverott
  SPDX-License-Identifier: Apache-2.0
  Maintainer: Sett Sarverott <sett@sarverott.com>
  Repository: https://github.com/Sarverott/skriptonus
  Authors: https://github.com/Sarverott/skriptonus/blob/master/.github/AUTHORS
*/
// The bodies a Demonic Entity can live in, and how to see whether one is alive.
// Everything here only looks: nothing is started, stopped or changed.
import { execFile } from "node:child_process";
import { promisify } from "node:util";

/** What the key "vessel" of a sigil file may hold: exactly one of these. */
export type Vessel =
  { container: string } | { daemon: string; user?: boolean } | { server: string } | { vm: string };

export interface Vitality {
  /** `absent`: the place was asked, and knows no such body. `unknown`: it could not be asked. */
  state: "running" | "stopped" | "absent" | "unknown";
  detail: string;
}

const PATIENCE = 3000;
const run = promisify(execFile);

function reason(error: unknown): string {
  if (!(error instanceof Error)) {
    return String(error);
  }
  // a program that was asked tells more than its exit code
  const said = (error as { stderr?: string }).stderr?.trim().split("\n").at(-1);
  if (said) {
    return said;
  }
  const { code } = (error.cause ?? error) as { code?: unknown };
  return typeof code === "string" ? code : (error.message.split("\n")[0] ?? "");
}

/** Says what is wrong with a "vessel", or gives it back typed. */
export function readVessel(value: unknown): Vessel | string {
  if (typeof value !== "object" || value === null) {
    return 'no "vessel" in the sigil file';
  }
  const kinds = ["container", "daemon", "server", "vm"].filter((kind) => kind in value);
  const [kind] = kinds;
  if (kind === undefined || kinds.length > 1) {
    return '"vessel" needs exactly one of: container, daemon, server, vm';
  }
  const name: unknown = (value as Record<string, unknown>)[kind];
  if (typeof name !== "string" || name === "") {
    return `"${kind}" of the vessel is not a name`;
  }
  return value as Vessel;
}

async function container(name: string): Promise<Vitality> {
  const args = ["inspect", "--type", "container", "--format", "{{json .State}}", "--", name];
  try {
    const { stdout } = await run("docker", args, { timeout: PATIENCE });
    const { Running, Status } = JSON.parse(stdout) as { Running: boolean; Status: string };
    return { state: Running ? "running" : "stopped", detail: Status };
  } catch (error) {
    if (/no such container/i.test((error as { stderr?: string }).stderr ?? "")) {
      return { state: "absent", detail: "no such container" };
    }
    throw error;
  }
}

async function daemon(unit: string, user: boolean): Promise<Vitality> {
  const scope = user ? ["--user"] : [];
  const args = [...scope, "show", "--property=LoadState,ActiveState,SubState", "--", unit];
  const { stdout } = await run("systemctl", args, { timeout: PATIENCE });
  const said = Object.fromEntries(stdout.split("\n").map((line) => line.split("=", 2)));
  if (said.LoadState === "not-found") {
    return { state: "absent", detail: "no such unit" };
  }
  const state = ["active", "reloading"].includes(said.ActiveState) ? "running" : "stopped";
  return { state, detail: `${said.ActiveState} (${said.SubState})` };
}

/** Any answer over HTTP is a sign of life, also an error page. */
async function server(address: string): Promise<Vitality> {
  const url = new URL(address);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return { state: "unknown", detail: `cannot ask over ${url.protocol}` };
  }
  try {
    const signal = AbortSignal.timeout(PATIENCE);
    const answer = await fetch(url, { signal, redirect: "manual" });
    await answer.body?.cancel();
    return { state: "running", detail: `HTTP ${answer.status}` };
  } catch (error) {
    if (reason(error) === "ECONNREFUSED") {
      return { state: "stopped", detail: "nobody listens there" };
    }
    throw error;
  }
}

async function vm(domain: string): Promise<Vitality> {
  const env = { ...process.env, LC_ALL: "C" };
  const args = ["--connect", process.env.LIBVIRT_DEFAULT_URI ?? "qemu:///system", "domstate"];
  try {
    const { stdout } = await run("virsh", [...args, "--", domain], { env, timeout: PATIENCE });
    const detail = stdout.trim();
    return { state: detail === "running" ? "running" : "stopped", detail };
  } catch (error) {
    if (/failed to get domain/.test((error as { stderr?: string }).stderr ?? "")) {
      return { state: "absent", detail: "no such domain" };
    }
    throw error;
  }
}

export async function lookInto(vessel: Vessel): Promise<Vitality> {
  try {
    if ("container" in vessel) {
      return await container(vessel.container);
    }
    if ("daemon" in vessel) {
      return await daemon(vessel.daemon, vessel.user === true);
    }
    if ("server" in vessel) {
      return await server(vessel.server);
    }
    return await vm(vessel.vm);
  } catch (error) {
    return { state: "unknown", detail: reason(error) };
  }
}
