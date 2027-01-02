import assert from "node:assert/strict";
import { test } from "node:test";
import { contentPackageVersions, nextM1Import, selectableImportVersion } from "../src/lib/content-package-content";

test("the admin offers each intermediate Mechanics edition in release order", () => {
  const paths = {
    "9709-m1-forces-and-equilibrium": ["1.0.2", "1.1.0", "1.2.0", "1.3.0"],
    "9709-m1-kinematics": ["1.0.1", "1.1.0", "1.2.0"],
    "9709-m1-newtons-laws": ["1.0.1", "1.1.0", "1.2.0", "1.3.0"],
    "9709-m1-energy-work-power": ["1.0.1", "1.1.0", "1.2.0"],
    "9709-m1-momentum": ["1.0.1", "1.1.0"],
  };
  for (const [key, versions] of Object.entries(paths)) {
    const editions = contentPackageVersions(key).reverse();
    assert.deepEqual(editions.map(p => p.version), versions);
    assert.equal(nextM1Import(key, undefined), undefined);
    assert.equal(nextM1Import(key, "0.0.0"), undefined);
    for (const [i, version] of versions.entries()) {
      const intermediate = i > 0 && i < versions.length - 1;
      assert.equal(selectableImportVersion(key, version), intermediate);
      assert.equal(nextM1Import(key, version), i < versions.length - 2 ? versions[i+1] : undefined);
    }
  }
  assert.equal(nextM1Import("9231-mechanics-projectiles", "1.1.0"), undefined);
  assert.equal(selectableImportVersion("9709-m1-kinematics", "1.9.0"), false);
  assert.equal(selectableImportVersion("9709-m1-other", "1.1.0"), false);
});
