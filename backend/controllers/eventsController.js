const Event = require("../models/Event");

// GET todos
exports.getEvents = async (req, res) => {
    try {
        const events = await Event.find();
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar eventos" });
    }
};

// GET por ID
exports.getEventById = async (req, res) => {
    try {
        const { id } = req.params;
        const event = await Event.findById(id);
        if (!event) return res.status(404).json({ message: "Evento não encontrado" });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar evento" });
    }
};

// POST
exports.createEvent = async (req, res) => {
    try {
        const { title, date } = req.body;
        const newEvent = new Event({ title, date });
        await newEvent.save();
        res.status(201).json(newEvent);
    } catch (error) {
        res.status(500).json({ message: "Erro ao criar evento" });
    }
};

// PUT
exports.updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, date } = req.body;
        const updatedEvent = await Event.findByIdAndUpdate(id, { title, date }, { new: true });
        if (!updatedEvent) return res.status(404).json({ message: "Evento não encontrado" });
        res.json(updatedEvent);
    } catch (error) {
        res.status(500).json({ message: "Erro ao atualizar evento" });
    }
};

// DELETE
exports.deleteEvent = async (req, res) => {
    try {
        const { id } = req.params;
        console.log("ID recebido para exclusão:", id);

        const deletedEvent = await Event.findByIdAndDelete(id);

        if (!deletedEvent) {
            return res.status(404).json({ message: "Evento não encontrado" });
        }

        res.json({ message: "Evento removido com sucesso" });
    } catch (error) {
        console.error("Erro ao remover evento:", error);
        res.status(500).json({ message: "Erro ao remover evento" });
    }
};
