import { render } from "@testing-library/react-native";
import { Event } from "../../context/EventContext";
import { Profile, ProfileProvider } from "../../context/ProfileContext";
import GameCard from "../GameCard";

const baseGame: Event = {
  id: "1",
  hostId: "host-john",
  name: "John D.'s Basketball Game",
  sport: "Basketball",
  venue: "Spoelhof Fieldhouse",
  dateTime: "2026-10-10T19:00:00.000Z",
  joinedCount: 6,
  minPlayers: 10,
  skillLevel: "Intermediate",
  status: "open",
  host: "John D.",
  roster: ["John D."],
  isJoinedByMe: false,
};

const baseProfile: Profile = {
  id: "host-john",
  displayName: "John D.",
  email: "jd@calvin.edu",
  skillLevel: "Intermediate",
};

describe("GameCard status badge", () => {
  it.each([
    ["open", "Open"],
    ["full", "Full"],
    ["cancelled", "Cancelled"],
  ] as const)("shows the %s status as '%s'", async (status, label) => {
    const { getByText } = await render(<GameCard game={{ ...baseGame, status }} />);

    expect(getByText(label)).toBeTruthy();
  });
});

describe("GameCard hosting badge", () => {
  it("shows 'You're hosting' when the signed-in student's id matches the game's hostId", async () => {
    const { getByText, getByTestId } = await render(
      <ProfileProvider startingProfile={baseProfile}>
        <GameCard game={baseGame} />
      </ProfileProvider>,
    );

    expect(getByText("You're hosting")).toBeTruthy();
    expect(getByTestId("game-card-hosting-1")).toHaveTextContent("You're hosting");
  });

  it("hides 'You're hosting' when the signed-in student's id does not match hostId", async () => {
    const { queryByText, queryByTestId } = await render(
      <ProfileProvider startingProfile={{ ...baseProfile, id: "student-other", displayName: "Alex B." }}>
        <GameCard game={baseGame} />
      </ProfileProvider>,
    );

    expect(queryByText("You're hosting")).toBeNull();
    expect(queryByTestId("game-card-hosting-1")).toBeNull();
  });

  it("hides 'You're hosting' when another student shares the host's name but has a different id", async () => {
    const { queryByText } = await render(
      <ProfileProvider startingProfile={{ ...baseProfile, id: "other-john", displayName: "John D." }}>
        <GameCard game={baseGame} />
      </ProfileProvider>,
    );

    expect(queryByText("You're hosting")).toBeNull();
  });

  it("hides 'You're hosting' when nobody is signed in", async () => {
    const { queryByText } = await render(
      <ProfileProvider>
        <GameCard game={{ ...baseGame, hostId: "11111111-1111-1111-1111-111111111111" }} />
      </ProfileProvider>,
    );

    expect(queryByText("You're hosting")).toBeNull();
  });
});
