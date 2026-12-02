import { providerAbstract } from "jive-abstract-connector/tools/provider-abstract.ts";
import { runResourceCli } from "jive-abstract-connector/tools/resource-cli/public/cli.ts";
import { name, version } from "../../package.json";
import { backendHost } from "../internal/public/backend-host";

runResourceCli({ abstract: providerAbstract({ packageName: name, provider: backendHost, exportName: "backendHost", componentApiType: "BackendHostComponentApi" }), version });
