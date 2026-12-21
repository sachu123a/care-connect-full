
import axiosConfig from "./AxiosConfig";
import { baseURL } from "./baseUrl";

export const registerAPI = async (data) => {
    return await axiosConfig("POST", `${baseURL}/register`, data, "");
};

export const loginAPI = async (data) => {
    return await axiosConfig("POST", `${baseURL}/login`, data, "");
};

// ==========================================
// ELDERLY APIs
// ==========================================

export const addElderly = async (data) => {
    return await axiosConfig("POST", `${baseURL}/addElderly`, data, "");
};

export const getAllElderly = async () => {
    return await axiosConfig("GET", `${baseURL}/getAllElderly`, "", "");
};

export const getSingleElderly = async (id) => {
    return await axiosConfig("GET", `${baseURL}/${id}/getSingleElderly`, "", "");
};

export const updateElderly = async (id, data) => {
    return await axiosConfig("PUT", `${baseURL}/${id}/updateElderly`, data, "");
};

export const deleteElderly = async (id) => {
    return await axiosConfig("DELETE", `${baseURL}/${id}/deleteElderly`, "", "");
};

export const getMyElderlyProfileAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getMyElderlyProfile`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const updateMyElderlyProfileAPI = async (data) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("PUT", `${baseURL}/updateMyElderlyProfile`, data, {
        Authorization: `Bearer ${token}`
    });
};

// ==========================================
// CAREGIVER APIs
// ==========================================

export const getMyCaregiverProfileAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getMyCaregiverProfile`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const updateMyCaregiverProfileAPI = async (data) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("PUT", `${baseURL}/updateMyCaregiverProfile`, data, {
        Authorization: `Bearer ${token}`
    });
};

export const getAllCaregiversAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getAllCaregivers`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const updateCaregiverStatusAPI = async (id, status) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("PUT", `${baseURL}/updateCaregiverStatus/${id}`, { status }, {
        Authorization: `Bearer ${token}`
    });
};

export const getApprovedCaregiversAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getApprovedCaregivers`, "", {
        Authorization: `Bearer ${token}`
    });
};

// ==========================================
// CARE REQUEST APIs
// ==========================================

export const getCaregiverRequestsAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getCaregiverRequests`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const updateCareRequestStatusAPI = async (id, status) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("PUT", `${baseURL}/updateCareRequestStatus/${id}`, { status }, {
        Authorization: `Bearer ${token}`
    });
};

export const createCareRequestAPI = async (data, message) => {
    const token = localStorage.getItem("token");

    const requestData =
        typeof data === "object" && data !== null
            ? data
            : {
                caregiverId: data,
                message: message || ""
            };

    return await axiosConfig("POST", `${baseURL}/createCareRequest`, requestData, {
        Authorization: `Bearer ${token}`
    });
};

export const getMyElderlyCareRequestsAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getMyElderlyCareRequests`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const getMyFamilyCareRequestsAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getMyFamilyCareRequests`, "", {
        Authorization: `Bearer ${token}`
    });
};

// ==========================================
// SCHEDULE APIs
// ==========================================

export const createScheduleAPI = async (data) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("POST", `${baseURL}/createSchedule`, data, {
        Authorization: `Bearer ${token}`
    });
};

export const getMySchedulesAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getMySchedules`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const updateScheduleStatusAPI = async (id, status) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("PUT", `${baseURL}/updateScheduleStatus/${id}`, { status }, {
        Authorization: `Bearer ${token}`
    });
};

export const getMyElderlySchedulesAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getMyElderlySchedules`, "", {
        Authorization: `Bearer ${token}`
    });
};

// ==========================================
// FAMILY CONNECTION APIs
// ==========================================

export const createFamilyConnectionRequestAPI = async (data) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("POST", `${baseURL}/createFamilyConnectionRequest`, data, {
        Authorization: `Bearer ${token}`
    });
};

export const getMyFamilyConnectionRequestsAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getMyFamilyConnectionRequests`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const updateFamilyConnectionStatusAPI = async (id, status) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("PUT", `${baseURL}/updateFamilyConnectionStatus/${id}`, { status }, {
        Authorization: `Bearer ${token}`
    });
};

export const getMyFamilyConnectionsAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getMyFamilyConnections`, "", {
        Authorization: `Bearer ${token}`
    });
};

// ==========================================
// ADMIN DASHBOARD APIs
// ==========================================

export const getAdminDashboardStatsAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getAdminDashboardStats`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const getAllUsersAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getAllUsers`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const getAllElderlyForAdminAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getAllElderlyForAdmin`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const getAllAdminSchedulesAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getAllAdminSchedules`, "", {
        Authorization: `Bearer ${token}`
    });
};

// ==========================================
// SUBSCRIPTION APIs
// ==========================================

export const getSubscriptionPlansAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getSubscriptionPlans`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const getAppointmentFeeAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getAppointmentFee`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const getMySubscriptionsAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getMySubscriptions`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const createSubscriptionCheckoutAPI = async (subscriptionId) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("POST", `${baseURL}/createSubscriptionCheckout`, { subscriptionId }, {
        Authorization: `Bearer ${token}`
    });
};

export const createAppointmentCheckoutAPI = async (careRequestId) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("POST", `${baseURL}/createAppointmentCheckout`, { careRequestId }, {
        Authorization: `Bearer ${token}`
    });
};

export const verifyCheckoutSessionAPI = async (sessionId) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/verifyCheckoutSession/${encodeURIComponent(sessionId)}`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const cancelSubscriptionAPI = async (subscriptionId) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("POST", `${baseURL}/cancelSubscription/${subscriptionId}`, {}, {
        Authorization: `Bearer ${token}`
    });
};

export const getAllSubscriptionsForAdminAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getAllSubscriptionsForAdmin`, "", {
        Authorization: `Bearer ${token}`
    });
};

// ==========================================
// PAYMENT APIs
// ==========================================

export const getMyPaymentsAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getMyPayments`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const getCaregiverSubscriptionPaymentsAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getCaregiverSubscriptionPayments`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const getPaymentDetailsAPI = async (id) => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getPaymentDetails/${id}`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const getAdminPaymentStatsAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig("GET", `${baseURL}/getAdminPaymentStats`, "", {
        Authorization: `Bearer ${token}`
    });
};

export const getAllPaymentsForAdminAPI = async (params = {}) => {
    const token = localStorage.getItem("token");
    const query = new URLSearchParams();

    if (params.status) query.set("status", params.status);
    if (params.type) query.set("type", params.type);
    if (params.search) query.set("search", params.search);

    const qs = query.toString();

    return await axiosConfig("GET", `${baseURL}/getAllPaymentsForAdmin${qs ? `?${qs}` : ""}`, "", {
        Authorization: `Bearer ${token}`
    });
};

// ==========================================
// CONTACT MESSAGE APIs
// ==========================================

// Public: Submit contact form
export const createContactMessageAPI = async (data) => {
    return await axiosConfig(
        "POST",
        `${baseURL}/createContactMessage`,
        data,
        ""
    );
};

// Admin: Get all contact messages
export const getAllContactMessagesAPI = async () => {
    const token = localStorage.getItem("token");

    return await axiosConfig(
        "GET",
        `${baseURL}/getAllContactMessages`,
        "",
        {
            Authorization: `Bearer ${token}`
        }
    );
};

// Admin: Update contact message status
export const updateContactMessageStatusAPI = async (id, status) => {
    const token = localStorage.getItem("token");

    return await axiosConfig(
        "PUT",
        `${baseURL}/updateContactMessageStatus/${id}`,
        { status },
        {
            Authorization: `Bearer ${token}`
        }
    );
};

// Admin: Delete contact message
export const deleteContactMessageAPI = async (id) => {
    const token = localStorage.getItem("token");

    return await axiosConfig(
        "DELETE",
        `${baseURL}/deleteContactMessage/${id}`,
        "",
        {
            Authorization: `Bearer ${token}`
        }
    );
};
