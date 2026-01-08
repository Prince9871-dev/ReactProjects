import conf from "../config/conf";
import { Client, Account, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
    }

    // Create new account (sign up) + auto login
    async createAccount(email, password, name) {
        const userAccount = await this.account.create(
            ID.unique(),
            email,
            password,
            name
        );

        if (userAccount) {
            return this.login({ email, password }); // auto login after signup
        }
        return userAccount;
    }

    // Login
    async login({ email, password }) {
        return this.account.createEmailSession(email, password);
    }

    // Get logged-in user
    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.error("Appwrite service :: getCurrentUser :: error", error);
            return null; // fallback
        }
    }

    // Logout
    async logout() {
        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.error("Appwrite service :: logout :: error", error);
        }
    }
}

// Create one object to use across the app
const authService = new AuthService();
export default authService;
