
exports.getAllCases = async (req, res) => {
    try {
        const cases = await Case.aggregate([
            {
                $lookup: {
                    from: "customers",
                    localField: "customerId",
                    foreignField: "_id",
                    as: "customerDetails"
                }
            },
            { $unwind: "$customerDetails" },
            {
                $lookup: {
                    from: "users",
                    localField: "assignedTo",
                    foreignField: "_id",
                    as: "staffDetails"

                }
            },
            { $unwind: "$staffDetails" },
            {
                $project: {
                    _id: 1,
                    caseTitle: 1,
                    priority: 1,
                    status: 1,
                    createdAt: 1,
                    "customerDetails.name": 1,
                    "staffDetails.username": 1,
                    "staffDetails.username": 1,
                    "staffDetails.role": 1

                }
            }


        ])
        return res.status(200).json(cases)
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

//create case
exports.createCase = async (req, res) => {
    try {
        const newCase = new Case(req.body)
        await newCase.save()
        return res.status(200).json({
            message: "case created",
            data: newCase
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}
//updatee case

exports.updateCase = async (req, res) => {
    try {
        const { id } = req.params
        const updated = await Case.findByIdAndUpdate(id, req.body, { new: true })
        res.status(200).json({ updatedData: updated })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
//delete

exports.deleteCase = async (req, res) => {

    try {
        await Case.findByIdAndDelete(req.params.id)
        res.status(204).json({ message: "case deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


//summary by status
exports.caseSummary = async (req, res) => {
    try {
        const summary = await Case.aggregate([
            {
                $group: {
                    _id: "$status",
                    total: { $sum: 1 }
                }
            }
        ])
        return res.status(200).json({ summary: summary })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}