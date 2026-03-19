export type ScheduleEvent = {
    title: string;
    time: string;
    mode: "Presencial" | "Online" | "Zoom";
};

export type ScheduleDay = {
    day: string;
    events: ScheduleEvent[];
};

export const schedule: ScheduleDay[] = [
    {
        day: "Lunes",
        events: [
            { title: "Reunión de varones", time: "20:00", mode: "Presencial" },
            { title: "Reunión de damas", time: "20:00", mode: "Online" },
        ],
    },
    {
        day: "Martes",
        events: [
            { title: "Reunión de oración", time: "20:00", mode: "Presencial" },
        ],
    },
    {
        day: "Miércoles",
        events: [
            { title: "Reunión de oración", time: "20:00", mode: "Zoom" },
        ],
    },
    {
        day: "Jueves",
        events: [
            { title: "Culto general", time: "20:00", mode: "Presencial" },
        ],
    },
    {
        day: "Viernes",
        events: [
            { title: "Semillitas (adultos mayores)", time: "15:30", mode: "Presencial" },
            { title: "Reunión de jóvenes", time: "19:30", mode: "Presencial" },
        ],
    },
    {
        day: "Domingo",
        events: [
            { title: "Escuela dominical", time: "11:00", mode: "Presencial" },
            { title: "Culto general", time: "11:00", mode: "Presencial" },
            { title: "Culto general vespertino", time: "17:00", mode: "Presencial" },
        ],
    },
];