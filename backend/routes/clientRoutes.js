const express = require("express")
const router = express.Router()

const authMiddleware = require("../middleware/authMiddleware")

const {
createClient,
getClients,
getClient,
updateClient,
deleteClient
} = require("../controllers/clientController")


router.post("/", authMiddleware, createClient)

router.get("/", authMiddleware, getClients)

router.get("/:id", authMiddleware, getClient)

router.put("/:id", authMiddleware, updateClient)

router.delete("/:id", authMiddleware, deleteClient)


module.exports = router