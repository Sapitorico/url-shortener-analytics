import type { Request, Response } from "express";

export default class SortenController {
    constructor() {}
    shorten = (req: Request, res: Response) =>{
        res.send("URL shortened!");
    }
}