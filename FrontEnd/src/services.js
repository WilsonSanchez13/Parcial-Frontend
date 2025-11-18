const BASE_URl = "http://localhost:8080/api/clinics";

const ClinicService = {
  getAll: function(){
     return axios.get(BASE_URl);
  },
  create: function(data){
     return axios.post(BASE_URl, data);
  },
  delete: function(id){
     return axios.delete(BASE_URl + "/" + id);
  }
}
