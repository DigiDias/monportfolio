import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Galerie from "../components/Galerie";

test("le clavier ouvre la modale, pose le focus, Échap la ferme et rend le focus", async () => {
  render(
    <Galerie titre="Application SAV" dossier="SAV">
      <p>Texte d'étude</p>
    </Galerie>
  );

  const vignette = screen.getByRole("button", { name: "SAV-0" });
  vignette.focus();
  userEvent.keyboard("{Enter}");

  const fermer = await screen.findByRole("button", { name: "Fermer" });
  await waitFor(() => expect(fermer).toHaveFocus());
  expect(screen.getByRole("dialog", { name: "Agrandissement" })).toHaveAttribute(
    "aria-modal",
    "true"
  );
  expect(document.body.style.overflow).toBe("hidden");

  userEvent.tab();
  expect(fermer).toHaveFocus();

  userEvent.keyboard("{Escape}");
  await waitFor(() =>
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  );
  expect(vignette).toHaveFocus();
  expect(document.body.style.overflow).toBe("");
});
