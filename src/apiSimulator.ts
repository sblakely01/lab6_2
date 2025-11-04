import { NetworkError } from "./errors";


interface Product {
    id: number;
    name: string;
    price: number;
}

interface Review {
    id: number;
    review: string;
}

interface SalesReport {
    id: number;
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}

const products: Product[] = [
    {id: 1, name: 'Bicycle', price: 24.99},
    {id: 2, name: 'Soccer Ball', price: 7.85},
    {id: 3, name: 'Easy Bake Oven', price: 19.99}
]

const productReviews: Review[] = [
    {id: 1, review: 'It was perfect for my nephew!'},
    {id: 1, review: 'I love the colors on it.'},
    {id: 3, review: 'The little cakes all come out burned =('},
    {id: 3, review: 'It is pretty easy, so I guess they named it well'}
]

const salesReport: SalesReport[] = [
    {id: 1, totalSales: 1874.25, unitsSold: 75, averagePrice: 24.99},
    {id: 2, totalSales: 1774.10, unitsSold: 226, averagePrice: 7.85},
    {id: 3, totalSales: 1908.17, unitsSold: 83, averagePrice: 22.99}
]


export function fetchProductCatalog() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve(products)
            } else {
                reject(new NetworkError(`Failed to fetch product catalog`));
            }
        }, 1000);
    })
}

export function fetchProductReview(productId: number) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve(productReviews.filter(review => review.id === productId));
            } else {
                reject(new NetworkError(`Failed to fetch product reviews for product ID ${productId}`));
            }
        }, 1500)
    })
}

export function fetchSalesReport(productId: number) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve(salesReport.filter(report => report.id === productId));
            } else {
                reject(new NetworkError(`Failed to fetch sales report for product ID ${productId}`));
            }
        }, 1000)
    })
}