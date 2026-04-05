import axiosInstance from "../assets/config/axios.config";

class ProductService {
    constructor(api){
        this.api = api;
    }

    async getProduct(){
        const res = await this.api.get("/products");
        return res.data?.data || res.data?.products || [];
    }

    async getProductById(id){
        if (!id) {
            throw new Error("Id yo'q!")
        }
        const res = await this.api.get("/products/" + id);
        return res.data;
    }

    async createProduct(productData) {
        const formData = new FormData();
        Object.keys(productData).forEach(key => {
            formData.append(key, productData[key]);
        });
        const res = await this.api.post("/products", formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return res.data;
    }
}

export default new ProductService(axiosInstance);