import TaskItem from "./TaskItem";
import { render, screen, fireEvent } from "@testing-library/react";
import { test, describe, expect } from "@jest/globals";

const createdTask = {
    id: 1,
    title: "Falar com o ferreiro",
    status: "aberto",
    created: new Date(Date.now()).toUTCString()
};

const concludedTask = {
    id: 2,
    title: "Falar com o cavaleiro",
    status: "concluido",
    created: new Date(Date.now()).toUTCString()
};

describe("Testando item", () => {
    test("Testando se está visível", () => {
        render(<TaskItem task={createdTask} />);

        expect(screen.getByTestId("taskItem")).toBeVisible();

        expect(screen.getByTestId("title").textContent).toBe("Falar com o ferreiro");
    });

    test("Testando se a edição está acessível", () => {
        render(<TaskItem task={createdTask} />);

        expect(screen.getByTestId("buttons")).toBeVisible();

        fireEvent.click(screen.getByTestId("editButton"));

        expect(screen.getByTestId("input")).toBeVisible();

        expect(screen.getByTestId("input")).toHaveValue("Falar com o ferreiro");
    });

    test("Testando se a edição é bloqueada quando concluído", () => {
        render(<TaskItem task={concludedTask} />);

        expect(screen.queryByTestId("buttons")).toBeNull();
    });
});
