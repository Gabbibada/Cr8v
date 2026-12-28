import { describe, expect, it } from "vitest";
import { checkFiles, freeSlots, MAX_PHOTO_BYTES } from "./photos";

const photo = (name: string, size = 1000, type = "image/jpeg") => ({ name, size, type });

describe("freeSlots", () => {
  it("offers ten slots and reuses gaps", () => {
    expect(freeSlots([])).toHaveLength(10);
    expect(freeSlots(["01.jpg", "03.jpg"])[0]).toBe("02.jpg");
  });
});

describe("checkFiles", () => {
  it("accepts exactly 5 MB and refuses more", () => {
    const { accepted, errors } = checkFiles([photo("ok", MAX_PHOTO_BYTES), photo("big", MAX_PHOTO_BYTES + 1)], 10);
    expect(accepted.map((f) => f.name)).toEqual(["ok"]);
    expect(errors).toEqual(["big is over 5 MB."]);
  });

  it("refuses files that aren't photos", () => {
    expect(checkFiles([photo("cv.pdf", 10, "application/pdf")], 10).errors).toEqual(["cv.pdf isn't a photo."]);
  });

  it("stops at the number of free places", () => {
    const { accepted, errors } = checkFiles([photo("a"), photo("b"), photo("c")], 1);
    expect(accepted).toHaveLength(1);
    expect(errors).toEqual(["You can have up to 10 photos."]);
  });
});
