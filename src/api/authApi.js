import axios from "axios";

const BASE_URL="http://localhost:5000/api/auth";//this is the backend login url 

const api=axios.create({
      baseURL:BASE_URL,
      headers:{
            "Content-Type":"application/json"
      },
});


//login route calling 
export const loginUser=async (email,password)=>{
      try{
            const res=await api.post("/login",{email,password});
            return res;
      }catch(err){
            console.log("Login Api error: ",err);
            throw(err.response?.data?.message || "Login failed, Please check your credentials");
      }
}

//register / signup user
export const registerUser=async (email,name,password)=>{
      try{
            const res=await api.post("/register",(name,email,password));
            return res;
      }catch(err){
            console.log("Register Api Error : ",err);
            throw(err.response?.data?.message || "Registration failed, Please check your credentials");
      }
}

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};









