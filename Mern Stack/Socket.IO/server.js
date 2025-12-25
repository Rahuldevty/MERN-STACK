const { Server } = require("engine.io");
const express = require("express");
const { createServer } = require("http");
const { join } = require("path");

const app = express();
const server = createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
