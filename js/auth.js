window.Auth = {
 async signIn(email,password){if(window.supabaseClient){const {data,error}=await supabaseClient.auth.signInWithPassword({email,password});if(error)throw error;const profile=await supabaseClient.from("profiles").select("*").eq("id",data.user.id).single();Store.set("user",{id:data.user.id,email:data.user.email,username:profile.data?.username||data.user.email,role:profile.data?.role||"student"});return Store.user()}
 const users=Store.get("users",[]);const u=users.find(x=>x.email.toLowerCase()===email.toLowerCase()&&x.passwordHash===btoa(unescape(encodeURIComponent(password))));if(!u)throw Error("Email or password is incorrect.");Store.set("user",{id:u.id,email:u.email,username:u.username,role:"student"});return Store.user()},
 async signUp(username,email,password){if(window.supabaseClient){const {data,error}=await supabaseClient.auth.signUp({email,password,options:{data:{username}}});if(error)throw error;return data}
 const users=Store.get("users",[]);if(users.some(x=>x.email.toLowerCase()===email.toLowerCase()))throw Error("An account with that email already exists.");const u={id:"u_"+Date.now(),username,email,passwordHash:btoa(unescape(encodeURIComponent(password)))};users.push(u);Store.set("users",users);Store.set("user",{id:u.id,email,username,role:"student"});return u},
 signOut(){Store.set("user",null);location.href="login.html"},
 requireAdmin(){const u=Store.user();return !!u&&u.role==="admin"}
};
