import api from "../api/axiosInstance";
import { CONTACT_ROUTES } from "../constants/apiRoutes";


export const postContactQuery = async (contactData) => {

    const response = api.post(CONTACT_ROUTES.CONTACT_QUERY, contactData)
    return response;
 
}