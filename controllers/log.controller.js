const logModel = require('../models/log.model');

async function getLogs(req, res) {
    try {
        const logs = await logModel.find().sort({ createdAt: -1 });
        res.status(200).json({
            status: true,
            message: "Logs found successfully",
            logs
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Error listing logs",
            error: error.message
        });
    }
}
async function getLogByActorId(req, res) {
    try {
        const log = await logModel.find({ actorId: req.params.id });
        res.status(200).json({
            status: true,
            message: "Logs found successfully",
            log
        });
    } catch (error) {
        return res.status(500).json({
            status: false,
            message: "Error getting logs   ",
            error: error.message
        });
    }
}

module.exports = { getLogs, getLogByActorId };