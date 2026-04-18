const bcrypt = require("bcrypt");
var jwt = require('jsonwebtoken');
var Register = require ("../Module/Register")
var Product = require("../Module/Product")
var Contact = require("../Module/Contact")
var  addcarts = require("../Module/mylist")


// =============================================== user ======================================================================

exports.secure = async function (req, res, next) {
    try {
        let token = req.headers.token;
        if (!token) {
            throw new Error("token not found");
        }
        var decoded = jwt.verify(token, "iliza");
        let checkUser = await Register.findById(decoded.id);
        if (!checkUser) {
            throw new Error("user not found");
        }
        req.userId = decoded.id;
        req.body.user = decoded.id;
        next();
    } catch (error) {
        res.status(404).json({
            status: "Fail",
            message: error.message,
        });
    }
}

exports.Signup = async function (req, res) {
    try {
        if (!req.body.fullName || !req.body.email || !req.body.password) {
            throw new Error("please enter all data");
        }
        req.body.password = await bcrypt.hash(req.body.password, 10)
        let data = await Register.create(req.body)
        let token = jwt.sign({ id: data._id }, "securedata")
        res.status(200).json({
            status: "Success",
            message: "Signup Successfully",
            data: data,
            token
        })
    } catch (error) {
        res.status(404).json({
            status: "Fail",
            message: error.message,
        })
    }
}


exports.Login = async function (req, res) {
    try {
        if (!req.body.password || !req.body.email) {
            throw new Error("please enter all data");
        }

        let user = await Register.findOne({ email: req.body.email });

        if (!user) {
            throw new Error("user not found");
        }

        let checkpass = await bcrypt.compare(req.body.password, user.password);
        if (!checkpass) {
            throw new Error("password incorrect");
        }

        let token = jwt.sign({ id: user._id }, "securedata");

        res.status(200).json({
            status: "success",
            message: "Login Successfully",
            token: token,  
            data: user
        });
    } catch (error) {
        res.status(404).json({
            status: "Fail",
            message: error.message,
        });
    }
}

exports.Contactcreate = async function (req, res, next) {
    try {
        const data = await Contact.create(req.body);
        res.status(200).json({
            status: "Success",
            message: "Message Add successfully",
            data,
        })
    } catch (error) {
        res.status(400).json({
            status: "Fail",
            message: error.message,

        })
    }
}
// ==========================================================================================================================================


// ======================================================= productcreate==================================================================
exports.Productcreate = async function (req, res, next) {
    try {
        req.body.img = req.files.img?.[0]?.filename || null;
        req.body.hoverimg = req.files.hoverimg?.[0]?.filename || null;
        const data = await Product.create(req.body);
        res.status(200).json({
            status: "Success",
            message: "Product add successfully",
            data,
        })
    } catch (error) {
        res.status(400).json({
            status: "Fail",
            message: error.message,

        })
    }
}


exports.productshow = async function (req, res) {
    try {
        let filter = {};
        if (req.query.category) {
            filter.category = req.query.category;
        }

        let data = await Product.find(filter);

        res.status(200).json({
            status: "Success",
            message: "Show Successfully",
            data: data,
        });
    } catch (error) {
        res.status(400).json({
            status: "Fail",
            message: error.message,
        });
    }
};


exports.findbyid = async function (req, res, next) {
	try {
		const data = await Product.find({ _id: req.query.id });
		res.status(200).json({
			status: "success",
			message: "PRODUCT find by id successfully",
			data,
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};


exports.productDelete = async function (req, res, next) {
	try {
		let id = req.query.id;
		console.log(id);

		let data = await Product.findByIdAndDelete(id);

		res.status(200).json({
			status: "success",
			message: "data delete successfully",
			data: data,
		});
	} catch (error) {
		res.status(404).json({
			status: "fail",
			message: error.message,
		});
	}
};

  exports.productUpdate = async function(req,res,next) {
    try{
     const data = await Product.findByIdAndUpdate(req.query.id ,req.body)
      res.status(200).json({
        status:"success",
        message:"create successfully",
        data:data
      })
    } catch (error){
      res.status(404).json({
        status:"fail",
        message:error.message
      })
    }
  };

// =============================================================== addcart =============================================================

exports.whishlistcreate = async (req, res) => {
  try {
    // If cartimg uploaded as file
 if (req.files && req.files.cartimage && req.files.cartimage.length > 0) {
  req.body.cartimage = req.files.cartimage[0].filename; // ✅ saves filename
}

    const data = await  addcarts.create(req.body);

    res.status(200).json({
      status: "success",
      message: "Product added to wishlist successfully",
      data,
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: error.message,
    });
  }
};


exports.whishlistshow = async (req, res) => {
  try {
    const data = await addcarts.find();
    res.status(200).json({
      status: "success",
      message: "Wishlist fetched successfully",
      data,
    });
  } catch (error) {
    res.status(400).json({
      status: "fail",
      message: error.message,
    });
  }
};


exports.findone = async (req, res) => {
  try {
    const data = await addcarts.find({id:req.query.id});
    res.status(200).json({
      status: "success",
      message: "Wishlist item deleted successfully",
      data:data,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Server error",
    });
  }
};


exports.whishDelete = async function (req, res, next) {
    try {
        let id = req.query.id;
        console.log(id);
        let data = await addcarts.findByIdAndDelete(id);
        res.status(200).json({
            status: "success",
            message: "data delete successfully",
            data: data,
        });
    } catch (error) {
        res.status(404).json({
            status: "fail",
            message: error.message,
        });
    }
};



  exports.contactschemaUpdate = async function(req,res,next) {
    try{
     const data = await Product.findByIdAndUpdate(req.query.id ,req.body)
      res.status(200).json({
        status:"success",
        message:"create successfully",
        data:data
      })
    } catch (error){
      res.status(404).json({
        status:"fail",
        message:error.message
      })
    }
  };





// exports.search = async function(req, res, next) {
//     try {
//         let data = await Wishlist.find({user: req.userId,  name: req.query.search})
//         console.log(data);
//         res.status(200).json({
//             status: "Success",
//             message:"Search Successfully",
//             data:data
//         })
//     } catch (error) {
//         res.status(404).json({
//             status:"Fail",
//             message:error.message
//         })
//     }
// };

// ============================================================= addwishlist ===========================================================



// Find by ID (GET)
exports.finddata = async (req, res) => {
  try {
    const id = req.query.id; // from ?id=...
    const item = await addcarts.findById(id);

    if (!item) {
      return res.status(404).json({ status: "fail", message: "Item not found" });
    }

    res.json({ status: "success", data: item });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

// ================================================== bestseller api====================================================
exports.toggleBestseller = async function (req, res, next) {
  try {
    // Update the isBestseller field for the product
    await Perfume.findByIdAndUpdate(req.query.id, { isBestseller: req.body.isBestseller });

    res.status(200).json({
      status: "Successfully",
      message: "Bestseller status updated successfully",
    });
  } catch (error) {
    res.status(404).json({
      status: "Fail",
      message: error.message,
    });
  }
};