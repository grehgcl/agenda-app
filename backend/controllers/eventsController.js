exports.getEvents = (req, res) => {
    res.json([
        { id: 1, title: "Reunião", date: "2026-04-26" },
        { id: 2, title: "Dentista", date: "2026-04-27" }
    ]);
};

const Event = require("../models/Event");

exports.getEvents = async (req, res) => {
    try {
        const events = await Event.find();
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar eventos" });
    }
};
