import { providerAbstract } from "jive-abstract-connector/tools/provider-abstract.ts";
import { runResourceCli } from "jive-abstract-connector/tools/resource-cli/public/cli.ts";
import { version } from "../../package.json";
import { backendHost } from "../internal/public/backend-host";

runResourceCli({ abstract: providerAbstract({ provider: backendHost, exportName: "backendHost", componentApiType: "BackendHostComponentApi" }), version });
