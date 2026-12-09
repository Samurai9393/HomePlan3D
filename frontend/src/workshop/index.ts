// The bundled furniture workshop: stair and kitchen kits that ship with HomePlan 3D (no pack, no licence). The
// module is registered where the editor loads, so the workshop code stays out of the 3D bundle.

import { MODULE_API, registerBuiltin, type NeonModule } from "../modules.ts";
import { kitchenEntry } from "./kitchen-library.ts";
import { kitchenPage } from "./kitchen-page.ts";
import { stairEntry } from "./stair-library.ts";
import { stairPage } from "./stair-page.ts";
import { WORKSHOP_ID } from "./state.ts";

export const WORKSHOP_MODULE: NeonModule = {
  api: MODULE_API,
  id: WORKSHOP_ID,
  pages: (host) => [stairPage(host), kitchenPage(host)],
  libraryEntries: (host) => [stairEntry(host), kitchenEntry(host)],
};

registerBuiltin(WORKSHOP_MODULE);
