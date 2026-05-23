import React, { useEffect, useState } from "react";
import { apiUrl, fileUrl } from "../backend/http";

function Menu() {
  const [menu, setMenu] = useState({
    breakfast: [],
    lunch: [],
    dinner: [],
  });

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch(`${apiUrl}menus/all`);
        const result = await res.json();

        console.log(result);

        setMenu({
          breakfast: result.breakfast || [],
          lunch: result.lunch || [],
          dinner: result.dinner || [],
        });
      } catch (err) {
        console.error(err);
      }
    };

    fetchMenu();
  }, []);
  return (
    <>
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp">
            <h5 className="section-title ff-secondary text-center text-primary fw-normal">
              Food Menu
            </h5>
            <h1 className="mb-5">Most Popular Items</h1>
          </div>

          <div
            className="tab-class text-center wow fadeInUp"
            data-wow-delay="0.1s"
          >
            <ul className="nav nav-pills justify-content-center mb-5 custom-tabs">
              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link active d-flex align-items-center"
                  data-bs-toggle="pill"
                  data-bs-target="#breakfast"
                >
                  <i className="fa fa-coffee me-2 text-primary"></i>
                  <div>
                    <small>Popular</small>
                    <h6>Breakfast</h6>
                  </div>
                </button>
              </li>

              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link d-flex align-items-center"
                  data-bs-toggle="pill"
                  data-bs-target="#lunch"
                >
                  <i className="fa fa-hamburger me-2 text-primary"></i>
                  <div>
                    <small>Special</small>
                    <h6>Lunch</h6>
                  </div>
                </button>
              </li>

              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link d-flex align-items-center"
                  data-bs-toggle="pill"
                  data-bs-target="#dinner"
                >
                  <i className="fa fa-utensils me-2 text-primary"></i>
                  <div>
                    <small>Lovely</small>
                    <h6>Dinner</h6>
                  </div>
                </button>
              </li>
            </ul>

            <div className="tab-content">
              {/* 🔹 TAB BREAKFAST */}
              <div id="breakfast" className="tab-pane fade show active p-0">
                <div className="row g-4">
                  {menu.breakfast.map((item) => (
                    <div className="col-lg-6" key={item.id}>
                      <div className="d-flex align-items-center">
                        <img
                          src={`${fileUrl}uploads/menu/${item.image}`}
                          className="img-fluid rounded flex-shrink-0"
                          alt={item.name}
                        />
                        <div className="ps-4 w-100">
                          <h5 className="d-flex justify-content-between border-bottom pb-2">
                            <span>{item.name}</span>
                            <span className="text-primary">{item.price}DT</span>
                          </h5>
                          <small
                            className="fst-italic"
                            dangerouslySetInnerHTML={{
                              __html: item.description,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 🔹 TAB LUNCH */}
              <div id="lunch" className="tab-pane fade p-0">
                <div className="row g-4">
                  {menu.lunch.map((item) => (
                    <div className="col-lg-6" key={item.id}>
                      <div className="d-flex align-items-center">
                        <img
                          src={`${fileUrl}uploads/menu/${item.image}`}
                          className="img-fluid rounded flex-shrink-0"
                          alt={item.name}
                        />
                        <div className="ps-4 w-100">
                          <h5 className="d-flex justify-content-between border-bottom pb-2">
                            <span>{item.name}</span>
                            <span className="text-primary">{item.price}DT</span>
                          </h5>
                          <small
                            className="fst-italic"
                            dangerouslySetInnerHTML={{
                              __html: item.description,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 🔹 TAB DINNER */}
              <div id="dinner" className="tab-pane fade p-0">
                <div className="row g-4">
                  {menu.dinner.map((item) => (
                    <div className="col-lg-6" key={item.id}>
                      <div className="d-flex align-items-center">
                        <img
                          src={`${fileUrl}uploads/menu/${item.image}`}
                          className="img-fluid rounded flex-shrink-0"
                          alt={item.name}
                        />
                        <div className="ps-4 w-100">
                          <h5 className="d-flex justify-content-between border-bottom pb-2">
                            <span>{item.name}</span>
                            <span className="text-primary">{item.price}DT</span>
                          </h5>
                          <small
                            className="fst-italic"
                            dangerouslySetInnerHTML={{
                              __html: item.description,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Menu;
