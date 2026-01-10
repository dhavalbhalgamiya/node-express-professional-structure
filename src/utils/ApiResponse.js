class ApiResponse {
  constructor(data, message = "Success", statuscode) {
    this.statusCode = statuscode;
    this.data = data;
    this.message = message;
    this.success = statuscode < 400;
  }
}
export { ApiResponse };
