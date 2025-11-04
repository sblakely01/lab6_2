

import { fetchProductCatalog, fetchProductReview, fetchSalesReport } from "./apiSimulator";

console.log("Fetching data...");

fetchProductCatalog()
    .then((products: any) => {
        console.log("Product Catalog: ", products);

        const reviewPromises = (products as any[]).map(product =>
            fetchProductReview(product.id)
            .then(reviews => ({
                productName: product.name,
                reviews,
            }))
            .catch(err => {
                console.error(`Error fetching reviews for ${product.name}`, err);
                return { productName: product.name, reviews: []};
            })
        );

        return Promise.all(reviewPromises);
    })
    .then(reviewResults => {
        console.log("Reviews fetched: ", reviewResults);

        return fetchSalesReport(1);
    })
    .then(sales => {
        console.log("Sales Report: ", sales);
    })
    .catch(error => {
        console.error("An error occurred: ", error);
    })
    .finally(() => {
        console.log("All API calls completed.");
    })
