const typeConsole = (type = "log") => {
    let t = type;
    if (!t) {
      t = "log";
    }
  
    let method = console.log;
    if (console[t] && typeof console[t] === "function") {
      method = console[t];
    }
  
    method(`Đây là type: ${t}`);
  };
  
  typeConsole("log");   
  typeConsole("warn"); 
  typeConsole("error"); 
  typeConsole();       
  