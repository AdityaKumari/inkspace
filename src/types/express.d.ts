declare global {
    namespace Express {
        interface Request {
            user?: {
                userid: number;
                role: string;
            };
        }
    }
}

export {};