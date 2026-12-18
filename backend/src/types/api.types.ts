export interface ApiResponse<T = null>{
  success:Boolean,
  message:String,
  data?:T,
  details?:unknown
}