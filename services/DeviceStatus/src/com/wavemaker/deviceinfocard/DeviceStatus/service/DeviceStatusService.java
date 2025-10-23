package com.wavemaker.device_status.DeviceStatus.service;


import com.wavemaker.device_status.DeviceStatus.model.*;
import com.wavemaker.device_status.DeviceStatus.model.RootRequest;
import com.wavemaker.device_status.DeviceStatus.model.RootResponse;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.lang.Object;
import org.springframework.util.MultiValueMap;
import feign.*;

public interface DeviceStatusService {

  /**
   * 
   * 
    * @param body RequestBody (optional)
    * @param x_RapidAPI_Key X-RapidAPI-Key (optional)
    * @param x_RapidAPI_Host X-RapidAPI-Host (optional)
   * @return RootResponse
   */
  @RequestLine("POST /connectivity")
  @Headers({
    "Content-Type: application/json",
    "Accept: application/json",
    "X-RapidAPI-Key: {x_RapidAPI_Key}",

    "X-RapidAPI-Host: {x_RapidAPI_Host}"  })
  RootResponse invoke(RootRequest body, @Param("x_RapidAPI_Key") String x_RapidAPI_Key, @Param("x_RapidAPI_Host") String x_RapidAPI_Host);

}
