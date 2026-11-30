import assert from "node:assert/strict";
import test from "node:test";
import { isPublicCmsSlug } from "../../lib/content/wordpress";

test("CMS test/sample/draft slugs are never public", () => {
  for (const slug of ["12-sided-steel-dumbbell-cms-sample", "cms-test-dumbbell", "draft-plate", "rubber-plate-test", "cms-demo"]) {
    assert.equal(isPublicCmsSlug(slug), false, slug);
  }
  for (const slug of ["twelve-sided-steel-dumbbell", "free-sample-guide", "testosterone-friendly-training", "hex-dumbbell-kg"]) {
    assert.equal(isPublicCmsSlug(slug), true, slug);
  }
});
