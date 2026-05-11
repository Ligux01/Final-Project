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
  it("should return an empty array if input is empty", () => {
    const array = [];
    const shuffled = shuffle(array);
    expect(shuffled).to.deep.equal([]);
  });

  it("should throw an error if input is null", () => {
    expect(() => shuffle(null)).to.throw();
  });

  it("should throw an error if input is undefined", () => {
    expect(() => shuffle(undefined)).to.throw();
  });
  it("should not modify the original array", () => {
    const array = [1, 2, 3];
    const original = [...array];
    shuffle(array);
    expect(array).to.deep.equal(original);
  });
});
