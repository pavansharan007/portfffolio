import { Client, Databases, ID } from "appwrite";

export class Services {
    client = new Client();

    constructor() {
        this.client
            .setEndpoint("https://fra.cloud.appwrite.io/v1")
            .setProject("6880ead7003795504241");

        this.databases = new Databases(this.client);
    }

    async createData({ name, email, phone, msg }) {
        try {
            return await this.databases.createDocument(
                "689a20fd001167cdcc65",
                "689a21060004bd2d178c",
                ID.unique(),
                {
                    name,
                    email,
                    phone,
                    msg,
                },
            );
        } catch (error) {
            console.error("Appwrite contact submit failed:", error);
            throw error;
        }
    }
}

const Icepooting = new Services();
export default Icepooting;