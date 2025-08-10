// src/api/portfolioApi.ts
import axios from "axios";

// Define the response type
export interface PortfolioItem {
    id: number;
    thumbnailUrl: string;
    title: string;
    caption: string;
}

// Fetch function
export async function getPortfolios(): Promise<PortfolioItem[]> {
    const response = await axios.get<PortfolioItem[]>(
        "https://localhost:7113/Portfolio/Get",
        {
            headers: {
                Accept: "*/*",
            },
        }
    );

    console.log(response.data)

    return response.data;
}
