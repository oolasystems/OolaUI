import type { OolaComponentDefinition } from "./component-contract";

/**
 * In-memory registry for trusted, already-loaded component definitions.
 * This deliberately does not import or execute arbitrary project-supplied code.
 * Project custom-component loading must be implemented behind the isolated preview boundary.
 */
export class OolaComponentRegistry {
  private readonly definitions = new Map<string, OolaComponentDefinition>();

  register(definition: OolaComponentDefinition): void {
    if (!definition.id.trim()) throw new Error("A component id is required.");
    if (this.definitions.has(definition.id)) {
      throw new Error(`Component "${definition.id}" is already registered.`);
    }
    this.definitions.set(definition.id, definition);
  }

  get(id: string): OolaComponentDefinition | undefined {
    return this.definitions.get(id);
  }

  list(family?: string): OolaComponentDefinition[] {
    const all = [...this.definitions.values()];
    return family ? all.filter((item) => item.family === family) : all;
  }

  unregister(id: string): boolean {
    const definition = this.definitions.get(id);
    if (!definition || definition.origin === "platform") return false;
    return this.definitions.delete(id);
  }
}
