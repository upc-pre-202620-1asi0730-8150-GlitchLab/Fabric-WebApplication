import {BaseEndpoint} from "../../shared/infrastructure/base-endpoint.js";

const signInEndpointPath = import.meta.env.VITE_SIGNIN_ENDPOINT_PATH;
const signUpEndpointPath = import.meta.env.VITE_SIGNUP_ENDPOINT_PATH;
const usersEndpointPath = import.meta.env.VITE_USERS_ENDPOINT_PATH;

export class IamApi {
    #signInEndpoint;
    #signUpEndpoint;
    #usersEndpoint;

    constructor() {
        this.#signInEndpoint = new BaseEndpoint(signInEndpointPath);
        this.#signUpEndpoint = new BaseEndpoint(signUpEndpointPath);
        this.#usersEndpoint = new BaseEndpoint(usersEndpointPath);
    }

    signIn(signInRequest) {
        return this.#signInEndpoint.create(signInRequest);
    }

    signUp(signUpRequest) {
        return this.#signUpEndpoint.create(signUpRequest);
    }

    getUsers() {
        return this.#usersEndpoint.getAll();
    }
}
