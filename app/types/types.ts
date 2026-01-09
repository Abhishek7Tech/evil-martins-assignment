export type Errors = {
    email?:
      | {
          errors: string[];
        }
      | undefined;
    password?:
      | {
          errors: string[];
        }
      | undefined;
  };