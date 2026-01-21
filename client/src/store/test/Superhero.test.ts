import { getSuperheroes } from "./../reducers/ActionCreators";
import * as api from "../../api/superhero";
import { Superhero } from "../../types/superhero";

jest.mock("../../api/superhero");
const mockedFetch = api.fetchSuperheroes as jest.MockedFunction<typeof api.fetchSuperheroes>;

describe("superhero async actions", () => {
  it("should fetch superheroes successfully", async () => {
    const mockData = [{ id: 1, nickname: "Batman" }] as Superhero[];
    mockedFetch.mockResolvedValueOnce(mockData);

    const dispatch = jest.fn();
    const thunk = getSuperheroes();

    await thunk(dispatch, () => ({}), {});

    const [pending, fulfilled] = dispatch.mock.calls;

    expect(pending[0].type).toBe(getSuperheroes.pending.type);
    expect(fulfilled[0].type).toBe(getSuperheroes.fulfilled.type);
    expect(fulfilled[0].payload).toEqual(mockData);
  });

  it("should handle fetch error", async () => {
    mockedFetch.mockRejectedValueOnce(new Error("Network Error"));

    const dispatch = jest.fn();
    const thunk = getSuperheroes();

    await thunk(dispatch, () => ({}), {});

    const [pending, rejected] = dispatch.mock.calls;

    expect(pending[0].type).toBe(getSuperheroes.pending.type);
    expect(rejected[0].type).toBe(getSuperheroes.rejected.type);
    expect(rejected[0].payload).toBe("Network Error");
  });
});