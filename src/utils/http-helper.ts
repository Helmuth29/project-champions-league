import { HttpResponse } from "../models/http-response-model"



export const ok = async (data: any): Promise<HttpResponse> => {
    return {
        statusCode: 200,
        body: data
    }
}

export const created1 = async ():Promise<HttpResponse> => {
 return {
    statusCode: 201,
    body: {
        message: "successful"
    }
 }
}


export const noContent = async():Promise<HttpResponse> => {
     return {
        statusCode: 204, 
        body: null
     }
}


export const badRequest = async (): Promise<HttpResponse> => {
 return {
    statusCode: 400,
    body:null,
 }
}

export function created(created: void) {
  throw new Error("Function not implemented.")
}
