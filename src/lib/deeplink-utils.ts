export const WING_DEEPLINK = "wingbankstage://payment?serviceType=BILLPAYON&orderId=ORDER006229150&merchant_name=Custom Merchant&merchant_id=263113&amount=1.00&currency=USD&ref_id=order_ref_1772507162&redirect_url=https://www.google.com/";

export interface DeeplinkParams {
  [key: string]: string;
}

export function parseDeeplink(uri: string): { protocol: string; host: string; params: DeeplinkParams } {
  try {
    const url = new URL(uri.replace("wingbankstage://", "http://placeholder/"));
    const params: DeeplinkParams = {};
    url.searchParams.forEach((value, key) => {
      params[key] = value;
    });

    return {
      protocol: "wingbankstage://",
      host: url.pathname.replace(/^\//, ""),
      params,
    };
  } catch (e) {
    console.error("Failed to parse deeplink", e);
    return { protocol: "", host: "", params: {} };
  }
}
