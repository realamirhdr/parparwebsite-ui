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

    return response.data;
}


export interface PortfolioImage {
    imageUrl: string;
}

export interface Portfolio {
    id: number;
    thumbnailUrl: string;
    title: string;
    caption: string;
    images: PortfolioImage[];
}

export async function getPortfolioById(id: string): Promise<Portfolio> {
    const response = await axios.get<Portfolio>(
        "https://localhost:7113/Portfolio/GetById?PortfolioId=" + id,
        {
            headers: {
                Accept: "*/*",
            },

            params: {
                PortfolioId: id,
            }

        }
    );

    return response.data;
}
