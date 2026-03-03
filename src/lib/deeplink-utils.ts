export interface DeeplinkParams {
  [key: string]: string;
}

export function parseDeeplink(uri: string): { protocol: string; host: string; params: DeeplinkParams } {
  const result = { protocol: "", host: "", params: {} as DeeplinkParams };
  
  if (!uri || typeof uri !== 'string' || uri.trim() === "") return result;

  try {
    // Normalize the custom protocol for the built-in URL parser
    const normalizedUri = uri.startsWith("wingbankstage://") 
      ? uri.replace("wingbankstage://", "http://placeholder/") 
      : uri;

    // By providing a base URL, the constructor won't throw if normalizedUri is relative (e.g. just a query string)
    const url = new URL(normalizedUri, "http://placeholder/");
    
    url.searchParams.forEach((value, key) => {
      result.params[key] = value;
    });

    result.protocol = uri.startsWith("wingbankstage://") ? "wingbankstage://" : "";
    result.host = url.host === "placeholder" ? url.pathname.replace(/^\//, "") : url.host;

    return result;
  } catch (e) {
    // Return empty state rather than throwing to allow for real-time editing
    return result;
  }
}
