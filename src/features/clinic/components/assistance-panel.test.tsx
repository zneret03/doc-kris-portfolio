import { render, screen } from "@testing-library/react";

import { AssistancePanel } from "@/features/clinic/components/assistance-panel";

const phone = { display: "0900-000-0000", e164: "+639000000000" };

describe("AssistancePanel", () => {
  it("offers only the phone while the site lists no email", () => {
    render(<AssistancePanel contact={{ phone, email: null, emergencyNumber: "911" }} />);

    expect(screen.getByRole("link", { name: "Phone 0900-000-0000" })).toHaveAttribute(
      "href",
      "tel:+639000000000",
    );
    expect(screen.queryByRole("link", { name: /^Email/ })).not.toBeInTheDocument();
    expect(screen.getByText(/^Call to ask about clinic schedules/)).toBeInTheDocument();
  });

  it("adds an email row and mentions email once there is one", () => {
    render(<AssistancePanel contact={{ phone, email: "clinic@example.com", emergencyNumber: "911" }} />);

    expect(screen.getByRole("link", { name: "Email clinic@example.com" })).toHaveAttribute(
      "href",
      "mailto:clinic@example.com",
    );
    expect(screen.getByText(/^Call or email to ask about clinic schedules/)).toBeInTheDocument();
  });
});
