// "use client";

// import { createContext, useContext, useEffect, useState } from "react";
// import { loginUser, logoutUser } from "@/services/authService";
// import {
//   saveToken,
//   getToken,
//   removeToken,
//   saveUser,
//   getUser,
//   removeUser,
// } from "@/utils/auth";

// const AuthContext = createContext(null);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   /**
//    * Check Authentication On App Load
//    */
//   useEffect(() => {
//     const initializeAuth = () => {
//       try {
//         const token = getToken();
//         const storedUser = getUser();

//         if (token && storedUser) {
//           setUser(storedUser);
//         }
//       } catch (error) {
//         console.error("Auth Initialization Error:", error);

//         removeToken();
//         removeUser();
//       } finally {
//         setLoading(false);
//       }
//     };

//     initializeAuth();
//   }, []);

//   /**
//    * Login Function
//    */
//   const login = async (email, password) => {
//     try {
//       const response = await loginUser({
//         email,
//         password,
//       });

//       /**
//        * Backend Response Expected:
//        * {
//        *   access_token: "...",
//        *   user: {...}
//        * }
//        */

//       const token = response.access_token;

//       saveToken(token);

//       if (response.user) {
//         saveUser(response.user);
//         setUser(response.user);
//       } else {
//         setUser({
//           email,
//         });
//       }

//       return response;
//     } catch (error) {
//       throw error;
//     }
//   };

//   /**
//    * Logout Function
//    */
//   const logout = () => {
//     logoutUser();

//     removeToken();
//     removeUser();

//     setUser(null);
//   };

//   /**
//    * Check Auth Status
//    */
//   const isAuthenticated = !!user;

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         loading,
//         login,
//         logout,
//         isAuthenticated,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// /**
//  * Custom Hook
//  */
// export const useAuth = () => {
//   const context = useContext(AuthContext);

//   if (!context) {
//     throw new Error("useAuth must be used within AuthProvider");
//   }

//   return context;
// };

"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { loginUser, logoutUser } from "@/services/authService";
import {
  saveToken,
  getToken,
  removeToken,
  saveUser,
  getUser,
  removeUser,
} from "@/utils/auth";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /**
   * Check Authentication On App Load
   */
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const token = getToken();
        const storedUser = getUser();

        if (token && storedUser) {
          setUser(storedUser);
        }
      } catch (error) {
        console.error("Auth Initialization Error:", error);

        removeToken();
        removeUser();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  /**
   * Login Function
   */
  const login = async (email, password) => {
    try {
      const response = await loginUser({
        email,
        password,
      });

      console.log("LOGIN RESPONSE:", response);

      console.log("ACCESS TOKEN:", response.accessToken);

      saveToken(response.accessToken);

      console.log("TOKEN AFTER SAVE:", localStorage.getItem("token"));

      saveUser(response.user);
      setUser(response.user);

      return response;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };
  /**
   * Logout Function
   */
  const logout = () => {
    logoutUser();

    removeToken();
    removeUser();

    setUser(null);
  };

  /**
   * Check Auth Status
   */
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Custom Hook
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};
