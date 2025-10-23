package com.wavemaker.device_status.DeviceLocationStatus.service;


import com.wavemaker.device_status.DeviceLocationStatus.model.*;
import com.wavemaker.device_status.DeviceLocationStatus.model.RootRequest;
import com.wavemaker.device_status.DeviceLocationStatus.model.RootResponse;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.lang.Object;
import org.springframework.util.MultiValueMap;
import feign.*;

public interface DeviceLocationStatusService {

  /**
   * 
   * 
    * @param body RequestBody (optional)
   * @return RootResponse
   */
  @RequestLine("POST /NACServices/services/device/status-location")
  @Headers({
    "Content-Type: application/json",
    "Accept: application/json",  })
  RootResponse invoke(RootRequest body);

}
