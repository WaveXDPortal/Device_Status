/*
 * Use App.getDependency for Dependency Injection
 * eg: var DialogService = App.getDependency('DialogService');
 */

/*
 * This function will be invoked when any of this prefab's property is changed
 * @key: property name
 * @newVal: new value of the property
 * @oldVal: old value of the property
 */
Prefab.onPropertyChange = function (key, newVal, oldVal) {
    /*
    switch (key) {
        case "prop1":
            // do something with newVal for property 'prop1'
            break;
        case "prop2":
            // do something with newVal for property 'prop2'
            break;
    }
    */
};

Prefab.onReady = function () {
    // this method will be triggered post initialization of the prefab.
    // Prefab.Variables.stvlistData.setData(
    //     (Prefab.assetappdetails || []).map((item, i) => ({ ...item, ...(Prefab.configurationdetails?.[i] || {}) }))
    // );
    const toArray = (data) => (typeof data === 'string' ? JSON.parse(data || '[]') : data || []);

    const assetDetails = toArray(Prefab.assetappdetails);
    const configDetails = toArray(Prefab.configurationdetails);

    Prefab.Variables.stvlistData.setData(
        assetDetails.map((item, i) => ({
            ...item,
            ...(configDetails[i] || {})
        }))
    );

};


/*
 * deviceStatusPayload
 */
Prefab.deviceStatusPayload = function (payload) {
    Prefab.payload = Prefab.nacspecificdetails || payload;
    Prefab.Variables.wsDeviceLocationstatus.invoke();
    // const assetDetails = JSON.parse(Prefab.assetappdetails || '[]');
    // const configDetails = JSON.parse(Prefab.configurationdetails || '[]');

    // Prefab.Variables.stvlistData.setData(
    //     assetDetails.map((item, i) => ({
    //         ...item,
    //         ...(configDetails[i] || {})
    //     }))
    // )
};

Prefab.wsDeviceLocationstatusonBeforeUpdate = function (variable, inputData, options) {
    inputData.RequestBody = Prefab.payload
};

Prefab.wsDeviceLocationstatusonError = function (variable, data) {
    Prefab.onApierror(data);
};

const fetchAddress = async (lat, lng) => {
    try {
        const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`;
        // const response = await fetch(url);
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Device Status/1.0 (praveen.kolan@wavemaker.com)'
            }
        });
        if (!response.ok) {
            console.log("Nominatim response error:", response.status);
            return {};
        }
        const data = await response.json();
        return {
            locationAddress: data.display_name,
            city: data.address?.city || data.address?.county,
            state: data.address?.state,
            pincode: data.address?.postcode || "",
            area: data.address?.neighbourhood || data.address?.road,
            country: data.address?.country
        };
    }
    catch (err) {
        console.log(err, 'fetechaddres');
        return { locationAddress: "Location not found" };
    }
};
Prefab.wsDeviceLocationstatusonSuccess = async function (variable, data) {
    try {
        if (data && Array.isArray(data.data) && data.data.length > 0) {
            const addressPromises = data.data.map(({ location }) => {
                const lat = location?.area?.center?.latitude;
                const lng = location?.area?.center?.longitude;
                return lat && lng
                    ? fetchAddress(lat, lng)
                    : Promise.resolve({ locationAddress: "Location not found" });
            });
            const addresses = await Promise.all(addressPromises);
            debugger
            const newArray = Prefab.Variables.stvlistData.dataSet.slice(0, addresses.length).map((item, index) => ({
                ...item,
                assetLocation: addresses[index]?.locationAddress || "Location not found"
            }));
            setTimeout(() => {
                Prefab.Variables.stvlistData.setData(newArray);
                Prefab.onApisuccess(newArray);
            }, 20)
        }
    }
    catch (err) {
        console.log(err, 'catch')
    }
};



/*
 * This method is used to override the required i18n labels.
 */
Prefab.setI18N = function (labelNameValuePair) {
    debugger;
    labelNameValuePair.forEach(function (item) {
        Prefab.App.getDependency('i18nService').prefabLocale.get('Device Status')[item.key] = item.value;
    })
};
