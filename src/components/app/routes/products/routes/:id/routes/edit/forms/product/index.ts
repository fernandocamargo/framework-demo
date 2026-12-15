import { defaults as read } from "@/components/app/routes/products/routes/:id/routes/edit/helpers/defaults";
import type { Read } from "@/components/app/routes/products/routes/:id/routes/edit/types";

export default ({ data }: { data: Read }) => read({ data });
