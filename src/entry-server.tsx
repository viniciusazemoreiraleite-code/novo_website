import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppRoutes } from "@/App";
import { PROFILE, SELECTED_WORKS } from "@/data/content";

export { PROFILE, SELECTED_WORKS };

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
}
