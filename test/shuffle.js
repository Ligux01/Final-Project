import { expect } from "chai";
import { shuffle } from "../src/shuffle.js";

describe("Shuffle testing", () => {
  it("should rearrange array elements without losing any", () => {
    const array = [1, 2, 3, 4, 5];
    const original = [...array];

    const shuffled = shuffle(array);

    expect(shuffled).to.not.deep.equal(original);
    //ensure all elements still exist
    expect(shuffled.sort()).to.deep.equal(original.sort());
  });
});
