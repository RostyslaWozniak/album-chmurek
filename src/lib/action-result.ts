export type ActionResult<FieldName extends string = string> =
    | { ok: true }
    | {
          ok: false;
          fieldErrors?: Partial<Record<FieldName, string>>;
          message?: string;
      };
