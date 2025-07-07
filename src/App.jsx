import { createTheme, ThemeProvider } from "@mui/material/styles";

import "./App.css";
/*MUI*/
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import { useEffect, useState } from "react";
import axios from "axios";
import moment from "moment";
import "moment/min/locales";
import { useTranslation } from "react-i18next";
moment.locales("ar");
let cancleAXios = null;
const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});
function App() {
  const { t, i18n } = useTranslation();

  const [weather, setWeather] = useState({});

  const [date, setDate] = useState("");
  const [local, setLocal] = useState("ar");
  useEffect(() => {
    i18n.changeLanguage(local);
    setDate(moment().format("LL"));
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=33.510414&lon=36.278336&appid=fa73206b9fdc0e2834f768d2cebffe0e",
        {
          cancelToken: new axios.CancelToken((c) => {
            cancleAXios = c;
          }),
        }
      )
      .then((res) => {
        setWeather({
          city: String(res.data.name),
          description: res.data.weather[0].description,
          minTem: res.data.main.temp_min,
          maxTem: res.data.main.temp_max,
          tem: res.data.main.temp,
          ic: ` https://openweathermap.org/img/wn/${res.data.weather[0].icon}@2x.png`,
        });
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {});
    return () => {
      cancleAXios();
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgb(80, 82, 82)",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {weather.city ? (
            <Container
              dir={local == "ar" ? "rtl" : "ltr"}
              maxWidth="sm"
              style={{
                backgroundColor: "#0D419C",
                borderRadius: "5px 4px",
                boxShadow: "0px 11px 4px rgba(0,0,0,0.2)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "end",
                  justifyContent: "start",
                }}
              >
                <Typography
                  variant="h2"
                  component="h2"
                  style={{ fontWeight: "600", margin: "15px" }}
                >
                  {t(weather.city)}
                </Typography>
                <Typography
                  variant="h5"
                  component="h5"
                  style={{ margin: "15px" }}
                >
                  {date}
                </Typography>
              </div>
              <hr></hr>
              <Grid container spacing={2}>
                <Grid size={6}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-around",
                      }}
                    >
                      <Typography
                        variant="h2"
                        component="h2"
                        style={{
                          fontFamily: "IBM",
                          margin: "15px",
                          fontSize: "100px",
                        }}
                      >
                        {t(Math.round(weather.tem - 272.15))}
                      </Typography>
                      <img
                        src={weather.ic}
                        style={{ width: "150px", height: "150px" }}
                      />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Typography
                        style={{
                          textAlign: "center",
                          margin: "10px",
                          fontWeight: "600",
                        }}
                      >
                        {t(weather.description)}
                      </Typography>
                      <Typography
                        style={{
                          textAlign: "right",
                          marginTop: "10px",
                          fontWeight: "600",
                          marginBottom: "20px",
                        }}
                      >
                        {t("Min")} {Math.round(weather.minTem - 272.15)} |{" "}
                        {t("Max")} {Math.round(weather.maxTem - 272.15)}
                      </Typography>
                    </div>
                  </div>
                </Grid>
                <Grid size={6}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      padding: "20px",
                    }}
                  >
                    <CloudIcon style={{ fontSize: "250px", color: "white" }} />
                  </div>
                </Grid>
              </Grid>
            </Container>
          ) : (
            <Typography variant="h2" component="h2">
              {t("Loading.....")}{" "}
            </Typography>
          )}
          <Container
            dir={local == "ar" ? "rtl" : "ltr"}
            maxWidth="sm"
            style={{
              margin: "10px",
              display: "flex",
              justifyContent: "end",
              marginTop: "20px",
            }}
          >
            <Button
              variant="text"
              className="bt"
              style={{ color: "white" }}
              onClick={() => {
                if (local == "ar") {
                  i18n.changeLanguage("en");
                  moment.locale("en");
                  setLocal("en");
                } else {
                  i18n.changeLanguage("ar");
                  moment.locale("ar");
                  setLocal("ar");
                }
              }}
            >
              {local == "ar" ? "english " : "عربي"}
            </Button>
          </Container>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
