import toast from "react-hot-toast";
import { sendMessage } from "../../api";
import type { SendWeeklyReportPayload } from "../../types";

export const useOnSendMessage = () => {
    const sendMessageFunction = async (payload: SendWeeklyReportPayload) => {
        try {
            await sendMessage(payload);
            toast.success("El reporte se envio correctamente")
        } catch (error : any) {
            const msg = error.response?.data?.message || "Error al enviar el reporte"
            console.error(msg)
            toast.error(msg);
        }
    }

    return { sendMessageFunction };
}