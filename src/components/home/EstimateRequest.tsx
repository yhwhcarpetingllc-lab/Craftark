import { contentFor, servicesIn } from "@/i18n/content";
import { getContent } from "@/i18n/server";
import { EstimateForm } from "./EstimateForm";

const options = (values: string[], labels: string[]) => values.map((value, i) => ({ value, label: labels[i] ?? value }));

/** The estimate form in the page's language. */
export async function EstimateRequest() {
  const { c } = await getContent();
  const en = contentFor("en");
  const f = c.common.form;
  return (
    <EstimateForm
      copy={{
        ...f,
        roles: options(en.common.form.roles, f.roles),
        needs: options(en.common.form.needs, f.needs),
        propertyTypes: options(en.common.form.propertyTypes, f.propertyTypes),
        budgets: options(en.common.form.budgets, f.budgets),
        services: options(
          servicesIn(en).map((s) => s.title),
          servicesIn(c).map((s) => s.title),
        ),
      }}
    />
  );
}
