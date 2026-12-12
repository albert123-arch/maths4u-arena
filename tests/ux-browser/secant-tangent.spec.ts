import { expect, test } from "@playwright/test";

const lesson = "/courses/maths4u-9709-p1/topics/orig_differentiation_derivatives#secant-tangent-explorer";

for (const width of [375, 1280]) {
  test(`contact and separation move the points over a fixed overview at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(lesson, { timeout: 60000 });
    const lab = page.getByRole("region", { name: "Secant and tangent explorer" });
    const a = lab.getByRole("spinbutton", { name: "Contact x" });
    const slider = lab.getByRole("slider", { name: "Contact x slider" });
    const h = lab.getByLabel("Horizontal separation h");
    const plots = lab.getByRole("img");
    const axis = plots.locator('[data-plot-axis="y"]');
    const curve = plots.locator("polyline");
    const p = plots.locator('[data-plot-point="P"] circle');
    const q = plots.locator('[data-plot-point="Q"] circle');

    await expect(async () => {
      await h.selectOption("0");
      await expect(plots).toHaveAccessibleName("Curve with tangent at P", { timeout: 2000 });
    }).toPass({ timeout: 30000 });
    await slider.press("ArrowLeft");
    await slider.press("ArrowLeft");
    await expect(a).toHaveValue("0.5");
    await expect(lab.getByText("Tangent gradient: -1", { exact: true })).toBeVisible();
    const yAxis = (await axis.getAttribute("d"))!, curvePoints = (await curve.getAttribute("points"))!;
    const pX = Number(await p.getAttribute("cx")), pY = Number(await p.getAttribute("cy"));
    await slider.press("Home");
    for (let i = 0; i < 3; i++) await slider.press("ArrowRight");
    await expect(a).toHaveValue("-0.75");
    await expect(lab.getByText("Tangent gradient: -3.5", { exact: true })).toBeVisible();
    await expect(axis).toHaveAttribute("d", yAxis);
    await expect(curve).toHaveAttribute("points", curvePoints);
    expect(Number(await p.getAttribute("cx"))).toBeLessThan(pX);
    expect(Number(await p.getAttribute("cy"))).toBeLessThan(pY);

    await h.selectOption("-1");
    await expect(lab.getByText("Chord gradient: -4.5", { exact: true })).toBeVisible();
    const left = Number(await q.getAttribute("cx"));
    await h.selectOption("1");
    const right = Number(await q.getAttribute("cx"));
    expect(left).toBeLessThan(Number(await p.getAttribute("cx")));
    expect(right).toBeGreaterThan(Number(await p.getAttribute("cx")));
    await expect(axis).toHaveAttribute("d", yAxis);
    await expect(curve).toHaveAttribute("points", curvePoints);

    await lab.getByLabel("Graph view").selectOption("zoom");
    await expect(lab.getByText("Q is outside the zoomed view.")).toBeVisible();
    expect(Number(await p.getAttribute("cx"))).toBeCloseTo(205);
    await lab.getByLabel("Graph view").selectOption("overview");
    await expect(axis).toHaveAttribute("d", yAxis);
  });
}
