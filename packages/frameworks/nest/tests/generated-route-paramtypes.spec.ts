import "reflect-metadata";
import { describe, expect, it } from "vitest";
import { Controller } from "@nestjs/common";
import { Kavo } from "@kavo/nest";
import { Todo } from "./support/fake-infrastructure.js";

/**
 * Issue #564: Nest 12.5 warns once per handler that has no
 * `design:paramtypes` while a `ValidationPipe` is bound. Generated routes
 * are built at decoration time, so the metadata is written by hand for
 * every one of them — not only the ones with a class-shaped body.
 */
function paramTypes(target: object, method: string): unknown {
  return Reflect.getMetadata("design:paramtypes", target, method);
}

describe("generated handlers carry design:paramtypes (#564)", () => {
  @Kavo(Todo)
  @Controller("todos")
  class TodosController {}
  const proto = TodosController.prototype;

  it("types a read route: id, query, preconditions, request", () => {
    expect(paramTypes(proto, "findOne")).toEqual([String, Object, Object, Object]);
    expect(paramTypes(proto, "findMany")).toEqual([Object, Object, Object]);
  });

  it("types a bodyless write: id, preconditions, request", () => {
    expect(paramTypes(proto, "deleteOne")).toEqual([String, Object, Object]);
  });

  it("types a body write with Object at the body slot when no class schema is set", () => {
    expect(paramTypes(proto, "createOne")).toEqual([Object, Object, Object]);
    expect(paramTypes(proto, "updateOne")).toEqual([String, Object, Object, Object]);
  });

  it("keeps the class-shaped body schema at the body slot", () => {
    class CreateTodoDto {
      title = "";
    }
    @Kavo(Todo, { schema: { input: { create: CreateTodoDto } } })
    @Controller("todos")
    class Schemaed {}
    expect(paramTypes(Schemaed.prototype, "createOne")).toEqual([CreateTodoDto, Object, Object]);
  });
});
