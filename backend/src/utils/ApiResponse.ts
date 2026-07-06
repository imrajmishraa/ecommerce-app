class ApiResponse<T> {
  public readonly success: boolean;
  public readonly statusCode: number;
  public readonly message: string;
  public readonly data: T;

  constructor(statusCode: number, data: T, message: string = "success") {
    this.statusCode = statusCode;
    this.success = statusCode >= 200 && statusCode <= 400;
    this.data = data;
    this.message = message;
  }
}

export { ApiResponse };
