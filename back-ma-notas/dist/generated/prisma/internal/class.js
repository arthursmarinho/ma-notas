import * as runtime from "@prisma/client/runtime/client";
const config = {
    "previewFeatures": [],
    "clientVersion": "7.10.0",
    "engineVersion": "0edf323efd1d98336f3f0a68684b56f689b900d3",
    "activeProvider": "postgresql",
    "inlineSchema": "generator client {\n  provider     = \"prisma-client\"\n  output       = \"../src/generated/prisma\"\n  moduleFormat = \"esm\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nmodel Review {\n  id     Int      @id @default(autoincrement())\n  title  String\n  score  String\n  review String\n  date   DateTime @default(now())\n}\n\nmodel User {\n  id       Int    @id @default(autoincrement())\n  username String @unique\n  password String\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"Review\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"title\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"score\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"review\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"date\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null,\"schema\":null},\"User\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"username\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"password\",\"kind\":\"scalar\",\"type\":\"String\"}],\"dbName\":null,\"schema\":null}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"Review.findUnique\",\"Review.findUniqueOrThrow\",\"orderBy\",\"cursor\",\"Review.findFirst\",\"Review.findFirstOrThrow\",\"Review.findMany\",\"data\",\"Review.createOne\",\"Review.createMany\",\"Review.createManyAndReturn\",\"Review.updateOne\",\"Review.updateMany\",\"Review.updateManyAndReturn\",\"create\",\"update\",\"Review.upsertOne\",\"Review.deleteOne\",\"Review.deleteMany\",\"having\",\"_count\",\"_avg\",\"_sum\",\"_min\",\"_max\",\"Review.groupBy\",\"Review.aggregate\",\"User.findUnique\",\"User.findUniqueOrThrow\",\"User.findFirst\",\"User.findFirstOrThrow\",\"User.findMany\",\"User.createOne\",\"User.createMany\",\"User.createManyAndReturn\",\"User.updateOne\",\"User.updateMany\",\"User.updateManyAndReturn\",\"User.upsertOne\",\"User.deleteOne\",\"User.deleteMany\",\"User.groupBy\",\"User.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"username\",\"password\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"contains\",\"startsWith\",\"endsWith\",\"not\",\"title\",\"score\",\"review\",\"date\",\"set\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
    graph: "UBUgCCwAAEIAMC0AAAQAEC4AAEIAMC8CAAAAAT0BAD0AIT4BAD0AIT8BAD0AIUBAAEMAIQEAAAABACABAAAAAQAgCCwAAEIAMC0AAAQAEC4AAEIAMC8CADwAIT0BAD0AIT4BAD0AIT8BAD0AIUBAAEMAIQADAAAABAAgAwAABQAwBAAAAQAgAwAAAAQAIAMAAAUAMAQAAAEAIAMAAAAEACADAAAFADAEAAABACAFLwIAAAABPQEAAAABPgEAAAABPwEAAAABQEAAAAABAQgAAAkAIAUvAgAAAAE9AQAAAAE-AQAAAAE_AQAAAAFAQAAAAAEBCAAACwAwAQgAAAsAMAUvAgBKACE9AQBJACE-AQBJACE_AQBJACFAQABQACECAAAAAQAgCAAADgAgBS8CAEoAIT0BAEkAIT4BAEkAIT8BAEkAIUBAAFAAIQIAAAAEACAIAAAQACACAAAABAAgCAAAEAAgAwAAAAEAIA8AAAkAIBAAAA4AIAEAAAABACABAAAABAAgBRUAAEsAIBYAAEwAIBcAAE8AIBgAAE4AIBkAAE0AIAgsAAA-ADAtAAAXABAuAAA-ADAvAgA0ACE9AQA1ACE-AQA1ACE_AQA1ACFAQAA_ACEDAAAABAAgAwAAFgAwFAAAFwAgAwAAAAQAIAMAAAUAMAQAAAEAIAYsAAA7ADAtAAAdABAuAAA7ADAvAgAAAAEwAQAAAAExAQA9ACEBAAAAGgAgAQAAABoAIAYsAAA7ADAtAAAdABAuAAA7ADAvAgA8ACEwAQA9ACExAQA9ACEAAwAAAB0AIAMAAB4AMAQAABoAIAMAAAAdACADAAAeADAEAAAaACADAAAAHQAgAwAAHgAwBAAAGgAgAy8CAAAAATABAAAAATEBAAAAAQEIAAAiACADLwIAAAABMAEAAAABMQEAAAABAQgAACQAMAEIAAAkADADLwIASgAhMAEASQAhMQEASQAhAgAAABoAIAgAACcAIAMvAgBKACEwAQBJACExAQBJACECAAAAHQAgCAAAKQAgAgAAAB0AIAgAACkAIAMAAAAaACAPAAAiACAQAAAnACABAAAAGgAgAQAAAB0AIAUVAABEACAWAABFACAXAABIACAYAABHACAZAABGACAGLAAAMwAwLQAAMAAQLgAAMwAwLwIANAAhMAEANQAhMQEANQAhAwAAAB0AIAMAAC8AMBQAADAAIAMAAAAdACADAAAeADAEAAAaACAGLAAAMwAwLQAAMAAQLgAAMwAwLwIANAAhMAEANQAhMQEANQAhDRUAADcAIBYAADoAIBcAADcAIBgAADcAIBkAADcAIDICAAAAATMCAAAABDQCAAAABDUCAAAAATYCAAAAATcCAAAAATgCAAAAATwCADkAIQ4VAAA3ACAYAAA4ACAZAAA4ACAyAQAAAAEzAQAAAAQ0AQAAAAQ1AQAAAAE2AQAAAAE3AQAAAAE4AQAAAAE5AQAAAAE6AQAAAAE7AQAAAAE8AQA2ACEOFQAANwAgGAAAOAAgGQAAOAAgMgEAAAABMwEAAAAENAEAAAAENQEAAAABNgEAAAABNwEAAAABOAEAAAABOQEAAAABOgEAAAABOwEAAAABPAEANgAhCDICAAAAATMCAAAABDQCAAAABDUCAAAAATYCAAAAATcCAAAAATgCAAAAATwCADcAIQsyAQAAAAEzAQAAAAQ0AQAAAAQ1AQAAAAE2AQAAAAE3AQAAAAE4AQAAAAE5AQAAAAE6AQAAAAE7AQAAAAE8AQA4ACENFQAANwAgFgAAOgAgFwAANwAgGAAANwAgGQAANwAgMgIAAAABMwIAAAAENAIAAAAENQIAAAABNgIAAAABNwIAAAABOAIAAAABPAIAOQAhCDIIAAAAATMIAAAABDQIAAAABDUIAAAAATYIAAAAATcIAAAAATgIAAAAATwIADoAIQYsAAA7ADAtAAAdABAuAAA7ADAvAgA8ACEwAQA9ACExAQA9ACEIMgIAAAABMwIAAAAENAIAAAAENQIAAAABNgIAAAABNwIAAAABOAIAAAABPAIANwAhCzIBAAAAATMBAAAABDQBAAAABDUBAAAAATYBAAAAATcBAAAAATgBAAAAATkBAAAAAToBAAAAATsBAAAAATwBADgAIQgsAAA-ADAtAAAXABAuAAA-ADAvAgA0ACE9AQA1ACE-AQA1ACE_AQA1ACFAQAA_ACELFQAANwAgGAAAQQAgGQAAQQAgMkAAAAABM0AAAAAENEAAAAAENUAAAAABNkAAAAABN0AAAAABOEAAAAABPEAAQAAhCxUAADcAIBgAAEEAIBkAAEEAIDJAAAAAATNAAAAABDRAAAAABDVAAAAAATZAAAAAATdAAAAAAThAAAAAATxAAEAAIQgyQAAAAAEzQAAAAAQ0QAAAAAQ1QAAAAAE2QAAAAAE3QAAAAAE4QAAAAAE8QABBACEILAAAQgAwLQAABAAQLgAAQgAwLwIAPAAhPQEAPQAhPgEAPQAhPwEAPQAhQEAAQwAhCDJAAAAAATNAAAAABDRAAAAABDVAAAAAATZAAAAAATdAAAAAAThAAAAAATxAAEEAIQAAAAAAAUEBAAAAAQVBAgAAAAFCAgAAAAFDAgAAAAFEAgAAAAFFAgAAAAEAAAAAAAFBQAAAAAEAAAAABRUABhYABxcACBgACRkACgAAAAAABRUABhYABxcACBgACRkACgAAAAUVABAWABEXABIYABMZABQAAAAAAAUVABAWABEXABIYABMZABQBAgECAwEFBgEGBwEHCAEJCgEKDAILDQMMDwENEQIOEgQREwESFAETFQIaGAUbGQscGwwdHAweHwwfIAwgIQwhIwwiJQIjJg0kKAwlKgImKw4nLAwoLQwpLgIqMQ8rMhU"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
export function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map